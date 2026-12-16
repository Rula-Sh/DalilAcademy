using DalilAcademy.API.Middleware;
using DalilAcademy.Core.Payments;
using DalilAcademy.Core.Repository;
using DalilAcademy.Core.Security;
using DalilAcademy.Core.Service;
using DalilAcademy.Core.Storage;
using DalilAcademy.Core.Validators;
using DalilAcademy.Infra.Data;
using DalilAcademy.Infra.Payments;
using DalilAcademy.Infra.Repository;
using DalilAcademy.Infra.Security;
using DalilAcademy.Infra.Service;
using DalilAcademy.Infra.Storage;
using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using Npgsql;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddEndpointsApiExplorer(); // Important for minimal APIs + Swagger (lets the system discover all the API endpoints in the code)
builder.Services.AddSwaggerGen(options => // creates the file that describes the project APIs
{
    options.SwaggerDoc("v1", new()
    {
        Title = "Dalil Academy LMS API",
        Version = "v1",
        Description = "Learning Management System API built with ASP.NET Core 10"
    });
    // add authorization option in swagger
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        Description = "Paste the token from /api/Auth/login"
    });
    options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
    {
        [new OpenApiSecuritySchemeReference("Bearer", document)] = []
    });
});

builder.Services.AddScoped<ICourseRepository, CourseRepository>();
builder.Services.AddScoped<ICourseService, CourseService>();
builder.Services.AddScoped<IStudentRepository, StudentRepository>();
builder.Services.AddScoped<IStudentService, StudentService>();
builder.Services.AddScoped<IInstructorRepository, InstructorRepository>();
builder.Services.AddScoped<IInstructorService, InstructorService>();
builder.Services.AddScoped<IEnrollmentRepository, EnrollmentRepository>();
builder.Services.AddScoped<IEnrollmentService, EnrollmentService>();
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddSingleton<IPasswordHasher, BcryptPasswordHasher>(); // used AddSingleton because nothing will changes between the requests (does not rely on DbContext), one version is enough

var connStr = builder.Configuration.GetConnectionString("DefaultConnection"); // Get the base connection string (no password) from appsettings.json
var connBuilder = new NpgsqlConnectionStringBuilder(connStr); // Build with NpgsqlConnectionStringBuilder
connBuilder.Password = builder.Configuration["DbPassword"]; // Read the password from user secrets
builder.Services.AddDbContext<AppDbContext>(options => // Register DbContext with the final complete connection string
    options.UseNpgsql(connBuilder.ConnectionString));

builder.Services.AddValidatorsFromAssemblyContaining<CreateCourseDtoValidator>(); // one AddValidatorsFromAssemblyContaining is enough to include all Validators in DalilAcademy.API

builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();

builder.Services.AddSingleton<ITokenService, JwtTokenService>();
builder.Services.AddScoped<IAuthService, AuthService>();
//var issuer = builder.Configuration["Jwt:Issuer"]; // i will need to also initialize audience & expiresInHours as well from appsettings.json, this is error prone, so its best to do it in a separate file which will be JwtSetting.cs
// the below code snippet teaches the application how to read the setting that we created it and how to let it check each token it recieves
var jwt = builder.Configuration.GetSection("jwt").Get<JwtSetting>(); // merges the key with the Jwt object in appsettings.json // allows me to use JwtSetting in program.cs
builder.Services.Configure<JwtSetting>(builder.Configuration.GetSection("jwt")); // to registers JwtSetting in the DI so that any other class needs it can use it in the constructor through IOptions
// activate the authentication & athorization using JWT
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(options =>
options.TokenValidationParameters = new TokenValidationParameters
{
    ValidateIssuer = true, // did we issue the token (create it // the issuer of the token)?
    ValidateAudience = true, // is the token for the project audience?
    ValidateLifetime = true, // is the token expired or not?
    ValidateIssuerSigningKey = true, // is the signiture correct or not?
    ValidIssuer = jwt!.Issuer,
    ValidAudience = jwt.Audience,
    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt.Key)),
    // IssuerSigningKey is the key that we used in the user secret 
    // SymmetricSecurityKey signes the token and checks it (the server can only do that)
    // Encoding.UTF8.GetBytes() converts the string to byte
    ClockSkew = TimeSpan.FromMinutes(1)  // the token is valid for 1 minute here after its expiration (used just incase the server time was different from the client side)
});
builder.Services.AddAuthorization();


builder.Services.AddSingleton<IImageService, LocalImageService>();
builder.Services.Configure<ImageStorageOptions>(o =>
    o.RootPath = builder.Environment.WebRootPath ?? Path.Combine(builder.Environment.ContentRootPath, "wwwroot", "images", "courses"));

builder.Services.AddHttpClient<ICurrencyService, CurrencyService>(client =>
{
    client.BaseAddress = new Uri($"{builder.Configuration["ExchangeRate:BaseUrl"]}{builder.Configuration["ExchangeRate:ApiKey"]}/"); // to get the BaseUrl from appsettings.json and the ApiKey from secrets.json user secrets
}).AddStandardResilienceHandler(); // AddStandardResilienceHandler is from Microsoft.Extensions.Http.Resilience package, it tries  retries with failed backoff, circuit breaker, timeouts again up to 3 times

builder.Services.AddScoped<IPaymentService, PaymentService>();
builder.Services.AddScoped<IPaymentRepository, PaymentRepository>();
var payPal = builder.Configuration.GetSection("paypal").Get<PayPalSetting>();
builder.Services.Configure<PayPalSetting>(builder.Configuration.GetSection("paypal"));
builder.Services.AddHttpClient<IPaymentGateway, PayPalPaymentGateway>(client =>
{
    client.BaseAddress = new Uri(payPal!.BaseUrl);
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});

// the above code is used to register the services that we need
var app = builder.Build(); // this line splits the project into two
// the below code manages the requests order.
/* Each request goes through stages (middlewares) (ex: one checks if the connection is safe, and the other checks the authorization, etc.)
   once the request passes those stages (middleware), it reaches the controller, which will do the work and return a response */

app.UseExceptionHandler(); // must be first in the pipeline, to catch errors from everything after it

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();  // If the database does not exist, it will be created and all migrations applied
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(options => // helps showing Swagger UI
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "Dalil Academy API v1");
        options.RoutePrefix = string.Empty; // Swagger at root
    });
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection(); // converts every http request to https

app.UseRouting();
app.UseCors("AllowAngularApp");

app.UseStaticFiles(); // allows reading files from wwwroot folder

app.UseAuthentication(); // checks if the sender is logged in (based on the request if it requires a logged in user)
app.UseAuthorization(); // checks the sender authorization, if his request is permissible or not

app.MapControllers(); // sends the request to the suitable controller

app.Run();

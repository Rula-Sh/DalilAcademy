using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Storage;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DalilAcademy.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    //[Authorize]
    // TODO: re-enable once frontend authorization is implemented
    public class ImagesController(IImageService images) : ControllerBase
    {
        [HttpPost]
        [Route("upload")]
        [RequestSizeLimit(3 * 1024 * 1024)] // Kestrel rejects bigger requests early (Kestrel exists between the client request and the ASP.NET Core app )
        public async Task<ActionResult<ImageUploadResponseDto>> UploadImage(IFormFile file)
        {
            await using var stream = file.OpenReadStream();
            var url = await images.SaveCourseImageAsync(stream, file.FileName, file.Length);
            return Ok(new ImageUploadResponseDto(url));
        }
    }
}

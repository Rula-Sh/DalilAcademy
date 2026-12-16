using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Entities;
using DalilAcademy.Core.Exceptions;
using DalilAcademy.Core.Mappings;
using DalilAcademy.Core.Repository;
using DalilAcademy.Core.Service;
using FluentValidation;

namespace DalilAcademy.Infra.Service
{
    public class StudentService(
            IStudentRepository studentRepository,
            IUserRepository userRepository,
            ICourseRepository courseRepository,
            IValidator<CreateStudentDto> CreateValidator,
            IValidator<UpdateStudentDto> UpdateValidator
        ) : IStudentService
    {
        public Task<List<StudentResponseDto>> GetAllAsync()
        {
            return studentRepository.GetAllAsync();
        }
        public Task<PageResult<StudentResponseDto>> GetPageAsync(int page, int pageSize)
        {
            return studentRepository.GetPageAsync(page, pageSize);
        }
        public async Task<PageResult<CourseResponseDto>> GetCoursesInPageAsync(int id, int page, int pageSize)
        {
            if (id < 1)
                throw new BadRequestException("Invalid Student ID");
            await GetByIdAsync(id);

            return await studentRepository.GetCoursesInPageAsync(id, page, pageSize);
        }
        public async Task<StudentResponseDto?> GetByIdAsync(int id)
        {
            if (id < 1)
                throw new BadRequestException("Invalid Student ID");

            var student = await studentRepository.GetByIdAsync(id) ?? throw new NotFoundException($"Student with ID {id} was not found");
            return student?.ToDto();
        }
        public async Task<StudentResponseDto> CreateAsync(CreateStudentDto dto, string hashPass)
        {
            var created = await CreateStudentUserCoreAsync(dto, hashPass, requireUpdatingPassword: false);
            return created.ToDto();
        }
        public async Task<User> RegisterAsync(CreateStudentDto dto, string hashPass)
        {
            var created = await CreateStudentUserCoreAsync(dto, hashPass, requireUpdatingPassword: true);
            return created.ToUserEntity();
        }
        private async Task<Student> CreateStudentUserCoreAsync(CreateStudentDto dto, string hashPass, bool requireUpdatingPassword)
        {
            await CreateValidator.ValidateAndThrowAsync(dto);

            var student = dto.ToEntity(dto.ToUserEntity(hashPass));
            student.User.RequireUpdatingPassword = requireUpdatingPassword;
            var created = await studentRepository.CreateAsync(student);

            return created;
        }
        public async Task UpdateAsync(int id, UpdateStudentDto input)
        {
            await UpdateValidator.ValidateAndThrowAsync(input);

            var student = await studentRepository.GetByIdAsync(id) ?? throw new NotFoundException($"Student with ID {id} was not found");
            var user = await userRepository.GetByEmailAsync(input.Email);
            if (user is not null && user.Email != input.Email)
                throw new ConflictException($"A user with this email already exists.");

            student.FullName = input.FullName;
            student.User.Email = input.Email;

            await studentRepository.UpdateAsync(student);
        }
        public async Task DeleteAsync(int id)
        {
            if (!await studentRepository.DeleteAsync(id))
                throw new NotFoundException($"Student with ID {id} was not found");
        }
        public async Task<List<CourseResponseDto>> GetFavorites(int id)
        {
            if (id < 1)
                throw new BadRequestException("Invalid Student ID");

            return await studentRepository.GetFavorites(id);
        }
        public async Task UpdateFavorite(int studentId, int courseId, bool toAdd)
        {
            if (studentId < 1)
                throw new BadRequestException("Invalid Student ID");
            if (courseId < 1)
                throw new BadRequestException("Invalid Course ID");

            var course = await courseRepository.GetByIdAsync(courseId) ?? throw new NotFoundException($"Course with ID {courseId} was not found");
            var student = await studentRepository.GetByIdAsync(studentId) ?? throw new NotFoundException($"Student with ID {studentId} was not found");

            if (toAdd)
                student.Favorites.Add(course);
            else
                student.Favorites.Remove(course);

            await studentRepository.UpdateAsync(student);
        }
        public async Task ClearFavorites(int id)
        {
            if (id < 1)
                throw new BadRequestException("Invalid Student ID");

            var student = await studentRepository.GetByIdAsync(id) ?? throw new NotFoundException($"Student with ID {id} was not found");
            student.Favorites.Clear();

            await studentRepository.UpdateAsync(student);
        }
    }
}

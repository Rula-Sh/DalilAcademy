using DalilAcademy.Core.DTOs;
using DalilAcademy.Core.Entities;
using DalilAcademy.Core.Service;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace DalilAcademy.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    //[Authorize]
    // TODO: re-enable once frontend authorization is implemented
    public class StudentsController(IStudentService studentService, IAuthService authService) : ControllerBase
    {
        [HttpGet]
        [Route("all")]
        [Authorize(Roles = Roles.Admin)]
        public async Task<ActionResult<List<Student>>> GetAll()
        {
            return Ok(await studentService.GetAllAsync());
        }

        [HttpGet]
        //[Authorize(Roles = Roles.Admin)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult<PageResult<StudentResponseDto>>> GetAllByPage([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            page = Math.Max(page, 1);
            pageSize = Math.Clamp(pageSize, 1, 50);
            return Ok(await studentService.GetPageAsync(page, pageSize));
        }

        [HttpGet]
        [Route("{id:int}/courses")]
        // [Authorize(Roles = $"{Roles.Admin},{Roles.Student}")]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult<PageResult<CourseResponseDto>>> GetCoursesInPage(int id, [FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            page = Math.Max(page, 1);
            pageSize = Math.Clamp(pageSize, 1, 50);
            return Ok(await studentService.GetCoursesInPageAsync(id, page, pageSize));
        }

        [HttpGet]
        [Route("{id:int}")]
        // [Authorize(Roles = Roles.Admin)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult<StudentResponseDto>> GetById(int id)
        {
            var student = await studentService.GetByIdAsync(id);
            if (student is null)
                return NotFound();

            return Ok(student);
        }

        [HttpPost]
        // [Authorize(Roles = Roles.Admin)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult<StudentResponseDto>> Create(CreateStudentDto dto)
        {
            var created = await authService.RegisterStudentByAdminAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut]
        [Route("{id:int}")]
        // [Authorize(Roles = Roles.Admin)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult> Update(int id, UpdateStudentDto student)
        {
            await studentService.UpdateAsync(id, student);
            return NoContent();
        }

        [HttpDelete]
        [Route("{id:int}")]
        // [Authorize(Roles = Roles.Admin)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult> Delete(int id)
        {
            await studentService.DeleteAsync(id);
            return NoContent(); ;
        }

        [HttpGet]
        [Route("{id:int}/favorites")]
        // [Authorize(Roles = Roles.Student)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult<PageResult<CourseResponseDto>>> GetFavorites(int id)
        {
            return Ok(await studentService.GetFavorites(id));
        }

        [HttpPost]
        [Route("{studentId:int}/favorites/{courseId:int}/update")]
        // [Authorize(Roles = Roles.Student)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult<PageResult<CourseResponseDto>>> UpdateFavorite(int studentId, int courseId, bool toAdd)
        {
            await studentService.UpdateFavorite(studentId, courseId, toAdd);
            return NoContent();
        }

        [HttpPost]
        [Route("{id:int}/favorites/clear")]
        // [Authorize(Roles = Roles.Student)]
        // TODO: re-enable once frontend authorization is implemented
        public async Task<ActionResult<PageResult<CourseResponseDto>>> ClearFavorites(int id)
        {
            await studentService.ClearFavorites(id);
            return NoContent();
        }
    }
}

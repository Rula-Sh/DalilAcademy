namespace DalilAcademy.Core.Entities
{
    public class Student
    {
        public int Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email => User.Email;
        public int Level { get; set; }
        public int UserId { get; set; }
        public required User User { get; set; }
        public List<Enrollment> Enrollments { get; set; } = [];
        public List<Course> Favorites { get; set; } = [];
    }
}

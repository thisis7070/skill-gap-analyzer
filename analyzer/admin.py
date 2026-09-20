from django.contrib import admin
from .models import Student, Skill, JobRole, StudentSkill, JobRoleSkill

admin.site.register(Student)
admin.site.register(Skill)
admin.site.register(JobRole)
admin.site.register(StudentSkill)
admin.site.register(JobRoleSkill)

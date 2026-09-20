from django.shortcuts import render


def home(request):
    return render(request, "analyzer/index.html")


def login_view(request):
    if request.method == "POST":
        user_id = request.POST.get("userId")
        password = request.POST.get("password")
        role = request.POST.get("role")

        print("User ID:", user_id)
        print("Password:", password)
        print("Role:", role)

    return render(request, "analyzer/index.html")
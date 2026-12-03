class employee:
    company = "Google"

shivam = employee()
saloni = employee()
rinki = employee()

shivam.salary = "1000"
saloni.salary = "400"
rinki.salary = "350"

print(shivam.company)
print(shivam.salary)
print(saloni.company)
print(saloni.salary)
print(rinki.company)
print(rinki.salary)


employee.company = "youtube"
print(shivam.company)
print(shivam.salary)
print(saloni.company)
print(saloni.salary)
print(rinki.company)
print(rinki.salary)
# koi bhi associted , adjective class se direct connected hai 
# jaise company sare employee ki hogi 
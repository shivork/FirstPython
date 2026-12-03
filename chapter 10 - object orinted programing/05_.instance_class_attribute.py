class employee:
    company = "Google"
    salary = 1000

shivam = employee()
saloni = employee()
rinki = employee()


# creating instance attribute salry for all objects
"""
shivam.salary = "1000"
saloni.salary = "400"
rinki.salary = "350"
"""
shivam.salary = 2000
print(shivam.company)
print(shivam.salary)
print(saloni.company)
print(saloni.salary)
print(rinki.company)
print(rinki.salary)

#print(saloni.address) # isame error aayega qki yah hai nahi class, or instanse attribute mai 


# pahle instence aatribute mai dekhega fir claass mai jayega check karne ke liye 
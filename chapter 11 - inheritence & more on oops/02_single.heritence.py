class employee:                  # BASE CLASS / PARENTS CLASS
    company = "google"

    def showdetail(self):
        print("this is an employee")


class programmer(employee):        # CHILD CLASS / DRIETS CLASS 
    language = "pytthon"
    company = "youtube"

    def getlanguage(self):
        print(f"the language is {self.language}")

    def showdetail(self):       # this is overriding
        print("this is A Programmer")


e = employee()
e.showdetail()        
p = programmer()
p.showdetail()
print(p.company)


# ISAME AIK PARENTS OR AIK CHILD HOTA HAI 
# JAISE AIK BASE OR AUIK DRIETS
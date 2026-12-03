class person :

    def __init__(self):                        # YE CONSTRUCTOR HAI 
        print("initialising person....\n")


    country = "india"
    def takebreath(self):
        print("i am brething....")

class employee(person):

    def __init__(self):                        # YE CONSTRUCTOR HAI 
        print("initialising employee..\n")

    company = "honda"    
    def getsalary(self):
        print(f"salry is {self.salary}")

    def takebreath(self) :
        super().takebreath()                   # YE SUPER WORD HAI 
        print("i am an programmer so i am luckly breathing+++")    

class programmer(employee):

    def __init__(self):                        # YE CONSTRUCTOR HAI 
        print("initialising programmer \n")


    company = "fiverr"
    def getsalary(self):
        super().takebreath()
        print(f"no salary to programmer")

    def takebreath(self):
        super().takebreath()                     # YE SUPER WORD HAI 
        print("i am a programmer so i am breathing+++")



p = employee()
p.takebreath()

e = employee()
e.takebreath()

pr = programmer()
pr.takebreath()
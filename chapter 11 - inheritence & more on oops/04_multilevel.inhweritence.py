class person :
    country = "india"
    def takebreath(self):
        print("i am brething....")

class employee(person):
    company = "honda"    

    def getsalary(self):
        print(f"salry is {self.salary}")

    def takebreath(self) :
        print("i am an programmer so i am luckly breathing+++")    

class programmer(employee):
    company = "fiverr"
    def getsalary(self):
        print(f"no salary to programmer")


p = employee()
print(p.company) # yah print nahi kar sakte hai Error through aayega 
p.takebreath()

e = employee()
e.takebreath()
print(e.company)


pr = programmer()
print(pr.company)
pr.getsalary()
print(pr.country) # dekho country programmer ke andhar nahi thi leki parents matlab PERSON ke pass thi to usane leli or print kara di 
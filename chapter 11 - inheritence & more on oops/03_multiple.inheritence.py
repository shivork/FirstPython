# ISAME DO PAENTS YA JYADA BHI HO SAKTE HAI , YA  HOTE HAI OR IAK CHILD HOTA HAI  - MUMMY + PAPA + CHILD 

class empoyee :
    company = "visa"
    ecode = 120

class freelancer :
    company = "fiverr"
    level = 0 
    def upgradelevel(self):
        self.level = self.level + 1

class programmer(empoyee, freelancer):  # jo bhi class pahle di  gai use pahle impotance di jaygi to yaha par pahle employee ka print hoga fir freelancer ka jais company print karayege to pahle pahli class ka hoga 
    name = "shivam" 


p = programmer()
p.upgradelevel()
print(p.level)




class employee:
    company = "camel"
    salary = 100
    location = "delhi"


 #  def changesalary(self,sal):    
   #    self.__class__.salary = sal     # is tarha sde bhi kar sakte ho   deonder class dwara 

    @classmethod # iski help se ham attribute change kar sakta hai

    def changesalary(cls ,sal):    # cls 
        cls.salary = sal

e = employee()
print(e.salary)
e.changesalary(455)
print(e.salary)
print(employee.salary)
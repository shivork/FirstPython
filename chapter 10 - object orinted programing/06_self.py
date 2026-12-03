class employee:
    company = "Google"
    def  getsalary(self):
        print(f"salary for this employee working in {self.company} is {self.salary}")


shivam = employee()
shivam.salary = 100000
shivam.getsalary()  # employee.getsalary(shivam), here self isa harry 


# nahi likha tha tab Employee Class se naya objectmila ya us ne banaya  
# SELF aik aisa perimeter hsai jo aotometically pass ho jata hai
# isaka matlab hai ki ap is objects ke dono attributes use karsakte ho 

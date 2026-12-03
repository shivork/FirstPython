# __init___ , yah self argument leta hai 
class employee:
    company = "Google"
    def __init__(self):
        print("employ is created") # yah object ko inislice karta hai 

    def getsalary(self, signature): # self to hamesha autometic hi passs hot  hai or ham jayda argument bhi pass kar sakte hai 
        print(f"salary for this employee working in {self.company} is {self.salary}\n{signature}")        

    @staticmethod      # yah use hai statics methods ka    
    def greet():  # self laga sakte hai 
        print("hello sir, goodmorning")
    @staticmethod
    def time ():
        print("the time is 9 am in the morning")

shivam = employee()
shivam.salary = 100000
shivam.getsalary("thanks!") # employee.getsalary(shivam), here self is a harry 
shivam.greet() # employ.greet 
shivam.time()
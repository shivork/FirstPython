class programmer:
    company = "microsoft"

    
    def __init__(self, name, product):
        self.name = name 
        self.product = product


    def getinfo(self) :
        print(f"the {self.company} name of my programmer is {self.name} and the product is {self.product}")   

shivam = programmer("shivam", "skype")        
gramo = programmer("gramo","github")
shivam.getinfo()
gramo.getinfo() 

# To isame ham programmer ki info ko store kar paya 
# yah jo company thi to use class attritude ban diya hai 
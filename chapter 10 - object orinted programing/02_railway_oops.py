class RailwayForm:
    formType = "RailwayForm"
    def printData(self):
        print(f"Name is {self.name}")
        print(f"Train is {self.train}")

shivamApplication = RailwayForm()
shivamApplication.name = "Shivam"
shivamApplication.train = "Rajdhani Express"

shivamApplication.printData()


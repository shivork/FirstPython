# 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 seats let be 

class train:

    def __init__(self, name, fare , seats):
        self.name = name
        self.fare = fare 
        self.seats = seats

    def getstatus(self):

        print("**************")
        print(f"the name of my trin is {self.name}")
        print(f"the seats avilable in the train are {self.seats}")
        print("***************")


    def farinfo(self):
         print(f"the price of the ticket is : Rs. {self.fare}")


    def bookticket(self):
        if(self.seats>0):
            print(f"your ticket is booked! your seat number is {self.seats} \nthankyou ")
            self.seats = self.seats -1
        else:
            print("sorry this train is full ! kindly try in tatkaal ")
            
    def cancellationticket(self, seatno) :  # advance but easy ]
        pass


       
intercity = train("intercity express: 14105", 90, 10) # 90 rs hai tarin ka or kull seat hai 10 

intercity.getstatus()
intercity.farinfo()
intercity.bookticket()
intercity.bookticket()
intercity.bookticket()
intercity.getstatus()

# agr seats 10 hai or tumne 10 book kareli hai to usame sorry batayega theek 
# or agr total 10 hai or us mai se tumne 5 book kar li to tumhe batayegqa ki  5 bachi  hai total seats 
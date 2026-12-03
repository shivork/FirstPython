# (a+bi)(c+di) = (ac-bd) + (ad+bc)i



class complex :
    def __init__(self, r, i):
        self.real = r
        self.imagionary = i

    def __add__(self,c):
        return complex(self.real  + c.real , self.imagionary + c.imagionary)
    
     
    def __mul__(self,c):
        mulreal = self.real * c.real - self.imagionary * c.imagionary
        mulimag = self.real*c.imagionary + self.imagionary*c.real
        return complex(mulreal,mulimag)
    
    
    def __str__(self):
        if self.imagionary<0:
            return f"{self.real} - {-self.imagionary}i" # isame - minuds isaliye lagaya ki isaki positive value aa jaye 
        else: 
           return f"{self.real} + {self.imagionary}i"

c1 = complex(1,-2)        
c2 = complex(331,-37)
print(c1+c2)
print(c1*c2)
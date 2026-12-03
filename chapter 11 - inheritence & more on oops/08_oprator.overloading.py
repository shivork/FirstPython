

class number:
    def __init__(self,num):   # init methods 
        self.num = num


    def __add__(self, num2):      # dendor | Add methods 
        print("lets add")
        return self.num + num2.num
    
    def __mul__(self, num2):     # mul methods
        print("lets mul")
        return self.num * num2.num
    
 # n1 aik number object hai jo maisne banaya hai 


n1 = number(4)
n2 = number(6)
sum = n1+n2
mul = n1*n2
print(sum)
print(mul)


"""
p1 +  p2 = Add methods 
p1 -  p2 = Sub methods
p1 *  p2 = mul methods 
p1 /  p2 = Truediv
p1 // p2 = Floordiv 

"""
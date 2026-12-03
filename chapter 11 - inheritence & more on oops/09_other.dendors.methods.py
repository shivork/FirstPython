class number:
    def __init__(self,num):   # init methods 
        self.num = num


    def __add__(self, num2):      # dendor | Add methods 
        print("lets add")
        return self.num + num2.num
    
    def __mul__(self, num2):     # mul methods
        print("lets mul")
        return self.num * num2.num
    
    def __str__(self):     #  STR dendor  methods
        print("lets mul")
        return f"decimal number : {self.num}"
    
    def __len__(self):  # LEN methods
        return 1
    
n = number(9) 
print(n)
print(len(n))


n1 = number(4)
n2 = number(6)
sum = n1+n2
mul = n1*n2
print(sum)
print(mul)

# MORE METHODS
 # GO TO GOOGLE AN TYPE THIS LINE FOR SEARCH OPERATOR 
#  PYTHON DOCS FOR OPERATOR OVERLOADING
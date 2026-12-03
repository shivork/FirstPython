def maximum(num1, num2, num3):
    if (num1>num2):
        if (num1>num3):
            return num1 
        else :
            return num3
    else :
        if(num2>num3):
           return num2   
        else:
            return num3

m = maximum(3,56,789)
print("the value of ther maximum is " + str(m))
# pahle num1 or num2 ko ladwa do or unme se jo jita fir usko  usko dusre ke sath  

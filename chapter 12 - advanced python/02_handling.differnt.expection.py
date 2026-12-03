try:
    a = int(input("enter the number : "))
    c = 1/a
    print(c)

except ValueError as e :
    print("exception occured") 
    print(e)   # yaha se error ko handle kare sakte hai  

except ZeroDivisionError as e :
    print("exception occured") 
    print(e)

print("thanks for using this code ")    
  
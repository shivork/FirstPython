def greet(name):
    print(f"good morning, {name}")
    

#print(__name__)  
if __name__ == "__main__":   # agra kahi uper wali  cheej import karni ho to ye syntex likhate hai  nahi to neeche wala oura bhi run ho jata hai 
    n = input("enter a name\n")
    greet(n)
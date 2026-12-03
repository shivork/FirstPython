a = int(input("enter the number 1\n "))
b = int(input("enter the number 2\n "))
c = int(input("enter the number 3\n "))
d = int(input("enter the number 4\n "))


if (a>d):
    f1 = a  # pahle aor d ko ladwaya agr a bada hai to f1 = d nahi to f1= a
else:
    f1 = d

if (b>c):
    f2 = b   # isame b or c ko ladwahya  agar b bada hai to f2 = b nahi to f2 = c 
else:
    f2 = c    

if (f1>f2):          # ab yaha f1 bada hai f2 se to f1 print  kaor agar f2 bada hai f1 se to  f2 print karo
    print(str(f1) + " is greatest")
else:
    print(str(f2) + " is greatest")  
   

   # ab ye final hai 
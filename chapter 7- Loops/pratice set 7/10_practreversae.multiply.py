num = int(input("enter the number"))
for i  in range(1,11):
 
 multiply = (str(num)+ "x" +str(i) + "=" +str(i*num))

 print(reversed(multiply))
 #  print(f"{num}X{i} = {num*i}")
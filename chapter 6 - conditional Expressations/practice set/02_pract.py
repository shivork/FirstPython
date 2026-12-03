sub1 = int(input("enter your first subject marks\n "))
sub2 = int(input("enter your second subject marks\n "))
sub3 = int(input("enter your third subject marks\n "))

if (sub1<33 or sub2<33 or sub3<33):
    print("you are fail you have 33% in one of the subject ")

if (sub1+sub2+sub3)/3<40 :
    print("you are fail due to total percentage less then 40")  

else:
    print("congratulation! you are passed  this exam")
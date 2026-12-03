l = [1,2,3,4,5,6,7,8,9,45,74,852,9,1,54]
for index, item in enumerate(l):
    if index==2 or index==4 or index==6:
           # print(index,item)
           print(f"{index+1}th element is {item}")
def square (num):
    return num*num


l = [1, 2, 3, 4, 5, 6, 7, 8]
 # methhod 
l2 = []
for item in l:
    l2.append(square(item))
    
print(l2)   # square nikalne ke liye 




# method 2

print(list(map(square,l)))   # in one line mai 
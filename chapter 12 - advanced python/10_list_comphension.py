a = [4,4,565,1285,4,1,5,3221,6,4642,5413,4,43,4,323,12]
'''b = []
for item in a :
    if item%2==0:
        b.append(item)
print(b)'''


# SHOUTCUT 
b = [i for i in a if i%2==0]
print(b)



T = [2,5,5,6,4,6,8,7,9,4,6,3,2]  # set 
S = {i for i in T}
print(S)
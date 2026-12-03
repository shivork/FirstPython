from functools import reduce
l = [1,2,3,4,5,6,6]


a = reduce(max,l)
print(a)
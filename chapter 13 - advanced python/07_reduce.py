from functools import reduce

sum = lambda a,b : a+b

l = [1,2,3,4,5,67,8,99]  # yah jod kar dedega tumhe 
val = reduce(sum,l)
print(val)
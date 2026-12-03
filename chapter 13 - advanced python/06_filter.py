# filter syntax


def greater_than_5(num):
    if num>5:
        return True
    else:
        return False
    
g10 = lambda  num: num>10  # ye lambda function hai 
l = [1,23,3,4,45,56,6,7,7,867,6,5,57,67]

print(list(filter(g10,l)))   # isame bada dikha raha hai select karke 
print(list(filter( greater_than_5,l)))  # isme 5 se greater 
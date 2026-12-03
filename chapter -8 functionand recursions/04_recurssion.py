# n! = 1*2*3*4*5*....*n
# n! = [1*2*3*4*5....n-1]*n
# n! = n*(N-1)!  # this is formula of this 
"""
n=0
product = 1
for i in range(n):
    product = product *(i+1)
print(product)"""

n = 0
def factorial_iter(n): # iter means iteritive factoriyal mathods  jo ki loops ka istamal kar kar ke factoriyal method nikalta ho
    product = 1 
    for i in range (n):
       product = product*(i+1)
    return product

def factorial_recursive(n):
    if n == 1 or 1 == 0:
        return 1 
      
    return n* factorial_recursive(n-1)



f = factorial_iter(5)    # 1*2*3*4* = 24 ,1*2*3*4*5 = 120
print(f)

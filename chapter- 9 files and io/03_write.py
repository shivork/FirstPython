"""
# appendent mode = (a)
f = open('another.txt','a')
f.write(" please the shivam singh rana")
f.closed

# agar is mai khologe to file mai jo bhi pahale se hai bo nahi hatega or jo bhi jodna hoto bah jod sakte hai 


# reading mode 
f = open('another.txt','r')
f.write(" please the shivam singh rana")
f.closed


# write mode = (w) 
f = open('another.txt','w')
f.write(" please the shivam singh rana")
f.closed

# agr is mode mai khologe to file mai jo bhi pahle se hai bha hat jayega sab or naya type ho jayega  


# updateing mode = (t)
f = open('another.txt','t')
f.write(" please the shivam singh rana")
f.closed
"""


# BEST MODE OF STATEMENT " WITH STATEMENT "

with open('another.txt')as f:
    a = f.read()
    print(a)
    # isame closed karenge  jarurat nahi hai 
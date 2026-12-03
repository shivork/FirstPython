# an empty set can be created  the below syntex

d = set()
print(type(d))
d.add(2)
d.add(7)
d.add(2)
d.add(7)
d.add(2)
d.add(7)  # sets hamesha elements ko repeat nahi karega chahe mai 1 ko das baar likh lu 

d.add((2,3,4)) # touple ko ham add kar sakte hai 

# d.add([3,5,4]) # to ham list ko sets mai add nahi kar sakte hai listr hassable nahi hai

# d.add({4:5}) # to a ham dictonary ko bhi nahi add kar sakte hai qki ye hassable nahi hai 

    
print(d)


# 2nd method = LEN method ye bata dega ki total kitane method hai  length of the sets 
print(len(d))


# 3rd mrthod = remove method , matlab ham kisi bhi element ko hata sakte hai  sets mai 
d.remove(7) # yev sets mai hai or run karne ke baad hat jata hai 
# d.remove(23) # lekin ye set mai nahi hai to ye ERROR dega set mai 
print(d)

# 4th = pop method -yah random vslue ko hata deta hai jo ki seta mai hoti hai 
print(d.pop())
print(d)

# 5th = clear method , d.clear -  isase sare set ko hata deta hai
# print(d.remove())
print(d)


"""
R2 = AUB  = jo A mai bhi ho or B mai bhi ho
R1+R2+R3 = A reverseUB = tino area ko union
R1+R2 = A triangle B  = matlab symattric area matlb R2 ko hatakar 
R1 = A-B  = circle A me se circle B ko hata dena hai
R2 = B-A  = B circle me se A circle ko hata dena """

# 6th = union method , d.union  = ({8,1,23})



# 7th = intersection method , d.intersection({4,5,6})


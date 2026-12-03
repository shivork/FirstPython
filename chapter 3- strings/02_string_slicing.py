name = "shivam"
#print(type(name))

#greeting = "good morning,"   # or hamesha jab bhi computer lenghta gintqa ghai to RIGHT SIDE SE 0 se start karta hai 
#print(type(greeting))        # left side se -1 se start karta hai 

# concanitaing two strings
#c = greeting + name
# print(greeting + name)

#print(c)

# letter search karna , total length hai total 5 hai to 5 tak hi jayega / character ko access kar sakte hai 
print(name[3])
print(name[-3])

# slicing = matalab tukde kar ke nikaal kar sakta hai 
print(name[0:3]) # matlab 0 se 2 tak ke leter dikhete hai lekin 3 nahi dikhata hai 
print(name[:3]) # is a same  (name[0:3])

print(name[2:]) # is a SAME AS (name[2:5] jitani lenght tak

print(name[-4:-1])   # is same as name[0:4]
print(name[-1])  # is same as a name[1:5]

#toish right tarf se ginata haio computer slicingkarne
#ai yah par -1 ko hide kar diya kyuki bah lasta hai
# matlab agar kisi karan bas problem aati ahi to ham  to ham likha sakte hai ki jaise nikall  ni ho 
# ki right tarf se 0 se count hota hai or left tarf se -1 se count start hota hai to agar ham likhe ki 
# jaise shivam me likha hai ki " V " Type kar wana ho to
# ham chahe "3" LIKHE or left tarf se -3 likhe to v hi print hi hoga kyuki right ki tarf se 0 ko add karke 4 padta hai
# or left se -3 padta hai to ham in mai khuch likhe print vahi hoga

name = "shivamisgood"

d = name[0:12:2] 
d = name[0::2] # matlab yah hai ki isane 0 se last tak gaya leki 2-2 ko skip kar ke qki skip cvalue 2 hai isliye
print(d)
#SIAIGO

# HAMESHA AIK BAAT YAAD RAKHNA KI AGAR AAGE AAP KHALI CHODOGE 
# TO BAHA STARTING AAYEGI JAISE 0 OR AGAR AAP LAST ME CHODTE HAI
#  TO BAHA PAR TOTAL LENGTH AAYEGI JAISE 12 HAI OR SKIP VALUE 2 HAI MATLAB 2-2 KO CHODKAR BAH LETTER LEGA 

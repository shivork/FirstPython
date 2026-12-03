#  THIS FIRST GAME OF MY COADING JOURNEY 
# snake water gun / rock paper scissors 

import random
def gamewin(comp, you):
    # if two value are equal , declare a tie!
    if comp == you:                                 # cop = competattior and computer iske sath aap khel rahe ho
        return None

    # check all possiblites  when computer choose s
    elif comp == 's':
        if you == 'w':
            return False
        elif you == 'g':
            return True
        
    # check all possiblites  when computer choose w    
    elif comp == 'w':
        if you == 'g':
            return False
        elif you == 's':
            return True
        
    # check all possiblites  when computer choose g    
    elif comp == 'g':
        if you == 's':
            return False
        elif you == 'w':
            return True
        
print("your turn: snake(s) water(w) or gun(g)")  # SHIVORKY MATLAB RANDOM KOI BHI JAISE COMPUTER DO USE KIYE HAI YAH BATANE KE LIYE OR OR BAHA PRINT KARWANE KE LIYE 
shivorky = random.randint(1,3)  # matlab 1 se 3 tak ke element repeat akrega 
print(shivorky)

if shivorky ==  1:
    comp = 's'
elif shivorky == 2:
    comp = 'w'
elif shivorky == 3:
    comp = 'g' 

you = input("your turn: snake(s) water(w) gun(g)")
a = gamewin(comp,you)
if a == None:
    print("the game is tie!")
elif a:
    print("you win!")
else:
    print(" you lose!")        



# module RANDOME  ke andhar aik function hota hai random int naam se t
# to yah jin numbero mai se aapko seect karwana ho to unko repeat karta hai 
import random
randnumber = random.randint(1,100)

userguess = None
guesses = 0

while(userguess != randnumber):
   userguess = int(input("enter your guess: "))
   guesses += 1

   if(userguess==randnumber):
        print("you are guessed it Right!")
   else:
         if(userguess>randnumber): 
           print("you are guessed wrong! enter a smaller number") 
         else:
          print("you are guessed wrong! enter a larger number") 
         
        
print (f"you guesses the the number  in {guesses} guesses")

with open("hiscore.txt","w") as f :
   hiscore = int(f.read())

   if(guesses<hiscore):
      print("you have just broken the hiscore! ")
      with open("hiscore.txt","w") as f :
        f.write(str(guesses))


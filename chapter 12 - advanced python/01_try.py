while(True):
    print("press q to quite")
    a = input("enter the number : ")
    if a == 'q':
        break
    try: 
       print ("trying....")             # TRY STATEMENT  KA USE 
       a = int(a)
       if a>6:
           print("you entered the number greater than 6")
    except Exception as e : 
        print(f"your input result is an error {e}")     

print("thanks for playing this game")



# isame hai matlab ham isake use se ham jis bhi cheej se error aaya hai to uasko dikhakar aage bad jayega or
# code excute hota rahega or error ke bajah se code rukega nahi 


# ISALYE YAHA " TRY " KA USE KARTE HAI  
# MATALAB PAHLE RUN HOGA OR JAISE HI ERROR THROUGH HOGA      TO USE CHODKAR SEEDHA NEECHE KA EXECUTE HONE LAGEGA 
# MATLAB EXCEPT WALI LINE EXECUTE HOGI  

# agr error ki list dekhani hai to different error bhi search kar sakte hai GOOOGLE PAR  
# jaise value error, name error  , syntax error etc baise bahut prakar ke hote hai error 
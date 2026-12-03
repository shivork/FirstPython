def remove_and_split(string, word):
    newstr = string.replace(word,"")
    return newstr.strip() # strip hamesha blank space hata deta hai 

this = "          harry is a good boy     "

n = remove_and_split(this, "harry") # harry ud gaya hai 
print(n)

#print(this)
#print(this.strip())

#ye question mai strings kar lena  
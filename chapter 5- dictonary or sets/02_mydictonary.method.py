mydict = {"harry": "a coder",
"shicodex": "this is creator",
"marks": [1,2,3,4,5,6],  
"shivam": {'harry':'player'},
1: 6
}


# dictonary methods

#1st : print the keys of dictonary (a.keys)
print(mydict.keys()) # isame sari keys show hone lagegi [a,b,c,] is type mai

print(list(mydict.keys())) # to tumhe sbse pahle list maio badalna hoga 
# agar aap direct type nikaloge to mydixt aauyega or pata nahi chalega

#2nd = a.value, yah ke sath sath uski values bhi show kara deta hai  
print(mydict.values())

#3rd = a.item,  isme ham keys ke ssmne uski value bhi print sakte hai (keys, values) for all itemsof containtens
print(mydict.items())

#4th = a.update, dictonary ke andhar jo bhi key or 
# add karwana ho uske liye pahle dict print karwao for new dic bana kar key add karo
#  or a.updat() ke baad bahi dict print karwalo dowara bobhi pairs ke sath
print(mydict)
updatedict = {
    "lovish": "mindblom",
    "shiecodex": "friensds", # isame hamne value bhi update kar di hai shiecodex ki
    1:3 # matlab pahle se likhi hui values ko  bhi update kar sakte hai 
}
mydict.update(updatedict)
print(mydict)

#5th = a.get ,  isaka matalb hai ki ham kisi bhi specific ki values bhi print karwa sakte hai 
print(mydict.get("harry")) # agar vah key jo andhar likhi hai key agar dic mai nahi hogi to NONE batayega 
print(mydict["harry"]) # agar vah key dic mai nahi hai to ERROR bataiyega 

# vaise to ye same klag rahe hai lekin difference bahut hai dono
 # or methods seekhane keliye python documentation me search kar sakter hai 
 

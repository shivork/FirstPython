
# update method 


marks = {"harry":100,
         "shivam":96,
         "ravi":67
         }






print(marks.items()) # key+valuer shows
print(marks.keys()) # only keys
print(marks.values())  # Only value show

marks.update({"shivam": 95, "renuka": 100}) # koi bhicheej jod bhi sakte hai  name ya or khuch dictonarty me
print(marks)  # hata sakte hai marks

#disctonary update ho jayegi nai ke hiusaab se 

marks = {"harry":100,
         "shivam":96,
         "ravi":67,  #  to dict tarah se ban jayegi
         "renuka":100
         }



# get method 

marks = {"harry":100,
         "shivam":96,
         "ravi":67
         }


"""print(marks.items()) # key+valuer shows
print(marks.keys()) # only keys
print(marks.values())  # Only value show"""


print(marks.get("shivam19"))  # print none
print(marks["shivam19"])  # return, an error


# chatgpt = give me some pithon disctonary method 
"""pop method 
pop item"""
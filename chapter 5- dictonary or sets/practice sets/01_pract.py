myDict = {
    "pankha": "fan",
    "dabba": "box",
    "tanki": "tank",
    "gadi": "van",
    "mej": "table",
    "kurshi": "chair"
}

print("you are options",myDict.keys())
a = input("enter the hindi words\n")
print("the meaning of your words is:", myDict[a])

# agar key dictonary mai nahi to ye wali line error mai nahi through nahi karegi 
print("the meaning of your words is :", myDict.get[a])
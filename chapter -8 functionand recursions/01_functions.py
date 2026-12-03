"""
marks1 = [45,76,86,77]
percentage1 = (sum(marks1)/400)*100
# percentage1 = ((marks[0]+ marks[1]+marks[2]+marks[3]+marks)/400)*100

d = (sum(marks1))
print(d)
print(percentage1)



marks2 = [45,96,45,85]
percentage2 = (sum(marks2)/400)*100
#percentage1 = ((marks[0]+ marks[1]+marks[2]+marks[3]+marks)/400)*100

e = (sum(marks2))
print(e)
print(percentage2) 
         """



# SECOND METHOD USE DEF FUNCTION

def percent(marks):
    
    p = ((marks[0]+ marks[1]+marks[2]+marks[3]+marks[4])/500)*100
    return p

marks1 = [45,76,86,77,45]
percentage1 = percent(marks1)

marks2 = [45,96,45,85,87]
percentage2 = percent(marks2)

print(percentage1)
print(percentage2)




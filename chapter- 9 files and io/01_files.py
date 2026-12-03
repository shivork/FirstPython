# file disk mai hoti hai 
# use open function to read the content of a file!
# f = open('sample.txt','r') 

f = open('sample,txt') # by default mode is r , matalab agar aap daloge nahi to bo autometic hi lelega r ko 

data = f.read()  # read is content yha kuch bhi likh sakte hai data ki jagah ham text bhi likh sakte , or agar aapne read kar li to aap fhir nahi read kar sakte ho uske liyte aapko ise ko hatana padega fir read kar paoge 
print(data)   # print is content
f.closed(data)  # close  the file 


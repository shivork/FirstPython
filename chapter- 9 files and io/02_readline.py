# READ LINE OPTION 
f = open('sample.txt')
# read first line 
data = f.read()
print(data)

# read second line 
data = f.read()
print(data)

# re3ad third line 
data = f.read()
print(data)

# read fourth line 
data = f.read()
print(data)

# read fifth line 
data = f.read()
print(data)
f.closed()


# MODES OF OPENNING A FILE 
""" 
R  - open for reading 
W - open for writing
A - open for appending 
T - open for updating 
'RB' - will open for a read in binary mode # matlab ki agr aa binary mode kisi file ko open karna chahte hai to RB likhana padega   # b = binary 
'RT' - will open for a read text mode # matlab hai ki agar aap kisi file ko text mode mai open karna chahte hai to RT likhate hai agr r bhi lik loge to bo khud t lik lega  t = text  
"""
# jo words capitls letter mai likhe hai vo small mai hai maine to unhe bas clean dikhane ke liye lika hai 


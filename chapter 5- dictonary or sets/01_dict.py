mydict = {
    "fast": "in a quick manner", 
    "harry": "a coder",
    "shicodex": "this is creator",
    "marks": [1,2,3,4,5,6],  
    "shivam": {'harry':'player'}  # second last print karna hai to aise print karte hai
  
}

# isame key double nahi ho sakti hai jais e marks only aik hai is dict  me 
mydict['marks'] = [45,34,56,78,9] # marks ko change kar sakte hai  is tarah 
print(mydict['fast'])
print(mydict['harry'])
print(mydict['shicodex'])
print(mydict['marks'])
print(mydict["shivam"]['harry'])


# yah unorderd hoti hai yah mutable hoti hai 
class sample :
    def __init__(self , name):
        self.name = name

obj = sample("shivam")        
print(obj.name)


# ha khuch bhi change kar sakte ho chahe khuch bhi rakh skte ho 
# lekin mai aisa karunga nahi agr kar diya to  dusre programmer confuce ho jayuege lekin karsakte hai is tarah 


class sample :
    def __init__(slf , name): # ha khuich bhi change kar sakte hai SLF, SHIVAM, ANYTHING 
        slf.name = name

obj = sample("shivam")        
print(obj.name)


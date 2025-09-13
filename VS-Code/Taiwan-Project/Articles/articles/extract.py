import os
import pandas as pd


l=[]
        
each_path = "./a/"+'6'+"/"+"tfidf.csv"
dataset = pd.read_csv(each_path)
l.append(list(dataset['word']))
print(len(l[0]))
print(l[0][1:500])

               



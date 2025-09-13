import pandas as pd
import nltk
from collections import Counter
import csv

# Load the dataset from CSV
df = pd.read_csv("FakedataSet.csv")

# Extract messages from the DataFrame
messages = df["Message"]

# Function to preprocess text
def preprocess_text(text):
    tokens = nltk.word_tokenize(text.lower())
    stopwords = nltk.corpus.stopwords.words("english")
    tokens = [token for token in tokens if token.isalnum() and token not in stopwords]
    return tokens

# Preprocess each message and flatten the list
preprocessed_tokens = [token for message in messages for token in preprocess_text(message)]

# Count the frequency of each token
token_frequency = Counter(preprocessed_tokens)

# Sort the tokens based on frequency
sorted_tokens = sorted(token_frequency.items(), key=lambda x: x[1], reverse=True)

# Write the keywords with ranking and without repetition to a CSV file
with open("keyword_output.csv", "w", newline="") as csvfile:
    fieldnames = ["Rank", "Keyword", "Occurrences"]
    writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
    writer.writeheader()

    keywords = set()
    for rank, (token, frequency) in enumerate(sorted_tokens, start=1):
        if token not in keywords:
            writer.writerow({"Rank": rank, "Keyword": token, "Occurrences": frequency})
            keywords.add(token)

print("Output has been written to keyword_output.csv")

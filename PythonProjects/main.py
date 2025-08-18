import requests

URL = 'https://api.pokemonbattle.ru/v2'
TOKEN = '2c9c571d27116ea7f2661047e66f85c2'
HEADER = {'Content-Type': 'application/json','trainer_token': TOKEN}
body_create = {
    "name": "Ciko5",
    "photo_id": 42
}

response_create = requests.post(url = f'{URL}/pokemons', headers = HEADER, json = body_create)

print(response_create.text)

pokemon_id = response_create.json()['id']

body_change ={
    "pokemon_id":pokemon_id,
    "name": "vilkin",
    "photo_id": 1
}

response_create1= requests.put(url = f'{URL}/pokemons', headers = HEADER, json = body_change)

print(response_create1.text)

body_addpokeball = {
    "pokemon_id": pokemon_id
}

response_create2= requests.post(url = f'{URL}/trainers/add_pokeball', headers = HEADER, json = body_addpokeball)

print(response_create2.text)

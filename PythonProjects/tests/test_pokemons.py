import requests
import pytest

URL = 'https://api.pokemonbattle.ru/v2'
TOKEN = '2c9c571d27116ea7f2661047e66f85c2'
HEADER = {'Content-Type': 'application/json','trainer_token': TOKEN}
TRAINER_ID = '38224'

def test_status_cod():
    response = requests.get(url = f'{URL}/trainers', params= {'trainer_id': TRAINER_ID})
    assert response.status_code == 200

def test_trainer_name():
    response_get = requests.get(url = f'{URL}/trainers', params= {'trainer_id': TRAINER_ID})
    assert response_get.json()['data'][0]['trainer_name'] == 'Кот Сова'

import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Pressable, Keyboard } from 'react-native';

export default function App() {
  // 1. Déclaration des États (States)
  const [valeur1, setValeur1] = useState('');
  const [valeur2, setValeur2] = useState('');
  const [operateur, setOperateur] = useState(null); // +, -, ou *
  const [resultat, setResultat] = useState('');

  // 2. Fonction de Calcul
  const calculer = () => {
    // Conversion des textes en nombres décimaux (parseFloat)
    const n1 = parseFloat(valeur1);
    const n2 = parseFloat(valeur2);

    // Vérification si les entrées sont valides
    if (isNaN(n1) || isNaN(n2)) {
      setResultat('Erreur : Entrez des nombres valides');
      return;
    }

    if (!operateur) {
      setResultat('Erreur : Choisissez un opérateur');
      return;
    }

    // Exécution du calcul selon l'opérateur choisi
    let res = 0;
    switch (operateur) {
      case '+':
        res = n1 + n2;
        break;
      case '-':
        res = n1 - n2;
        break;
      case '*':
        res = n1 * n2;
        break;
      default:
        return;
    }

    // Mise à jour de l'état du résultat (converti en chaîne de caractères)
    setResultat('Résultat : ' + res.toString());
    Keyboard.dismiss(); // Ferme le clavier après le calcul
  };

  // 3. Fonction Reset (Clear)
  const reinitialiser = () => {
    setValeur1('');
    setValeur2('');
    setOperateur(null);
    setResultat('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>TP Calculatrice</Text>

      {/* Champs de saisie */}
      <TextInput
        style={styles.input}
        placeholder="Entrez le nombre 1"
        keyboardType="numeric"
        value={valeur1}
        onChangeText={setValeur1}
      />
      <TextInput
        style={styles.input}
        placeholder="Entrez le nombre 2"
        keyboardType="numeric"
        value={valeur2}
        onChangeText={setValeur2}
      />

      {/* Choix de l'opérateur avec Pressable */}
      <View style={styles.row}>
        {['+', '-', '*'].map((op) => (
          <Pressable
            key={op}
            style={[
              styles.btnOperateur,
              operateur === op && styles.btnOperateurSelectionne // Change la couleur si sélectionné
            ]}
            onPress={() => setOperateur(op)}
          >
            <Text style={styles.textOperateur}>{op}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.selectionInfo}>Opération choisie : {operateur || 'Aucune'}</Text>

      {/* Boutons d'action */}
      <View style={styles.actions}>
        <Button title="Calculer" onPress={calculer} />
        <View style={{ marginTop: 10 }}>
          <Button title="Clear" onPress={reinitialiser} color="red" />
        </View>
      </View>

      {/* Affichage du résultat */}
      <Text style={styles.resultat}>{resultat}</Text>
    </View>
  );
}

// 4. Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    fontSize: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  btnOperateur: {
    backgroundColor: '#ddd',
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },
  btnOperateurSelectionne: {
    backgroundColor: '#007BFF', // Bleu quand sélectionné
  },
  textOperateur: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  selectionInfo: {
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  actions: {
    marginBottom: 20,
  },
  resultat: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    color: 'green',
  },
});
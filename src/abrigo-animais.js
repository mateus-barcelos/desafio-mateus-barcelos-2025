
class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { especie: 'cão', brinquedos: ['RATO','BOLA'] },
      Mimi: { especie: 'gato', brinquedos: ['BOLA','LASER'] },
      Fofo: { especie: 'gato', brinquedos: ['BOLA','RATO','LASER'] },
      Zero: { especie: 'gato', brinquedos: ['RATO','BOLA'] },
      Bola: { especie: 'cão', brinquedos: ['CAIXA','NOVELO'] },
      Bebe: { especie: 'cão', brinquedos: ['LASER','RATO','BOLA'] },
      Loco: { especie: 'jabuti', brinquedos: ['SKATE','RATO'] }
    };
    this.toysSet = new Set();
    Object.values(this.animais).forEach(a => a.brinquedos.forEach(b => this.toysSet.add(b)));
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    if (typeof brinquedosPessoa1 !== 'string' || typeof brinquedosPessoa2 !== 'string' || typeof ordemAnimais !== 'string') {
      return { erro: 'Animal inválido' };
    }
    const parseList = (s) => s.split(',').map(x => x.trim()).filter(x => x.length>0);
    const p1 = parseList(brinquedosPessoa1);
    const p2 = parseList(brinquedosPessoa2);
    const ordem = parseList(ordemAnimais);

    const hasDuplicate = (arr) => {
      const seen = new Set();
      for (const v of arr) {
        if (seen.has(v)) return true;
        seen.add(v);
      }
      return false;
    };

    if (hasDuplicate(ordem)) return { erro: 'Animal inválido' };

    for (const nome of ordem) {
      if (!this.animais[nome]) return { erro: 'Animal inválido' };
    }

    const validateToysList = (arr) => {
      if (hasDuplicate(arr)) return false;
      for (const t of arr) {
        if (!this.toysSet.has(t)) return false;
      }
      return true;
    };

    if (!validateToysList(p1) || !validateToysList(p2)) return { erro: 'Brinquedo inválido' };

    const isSubsequence = (sequence, pattern) => {
      let i = 0;
      for (const item of sequence) {
        if (item === pattern[i]) {
          i++;
          if (i === pattern.length) return true;
        }
      }
      return pattern.length === 0 ? true : i === pattern.length;
    };

    const containsAll = (sequence, pattern) => {
      const set = new Set(sequence);
      for (const p of pattern) if (!set.has(p)) return false;
      return true;
    };

    const resultados = {};
    let count1 = 0;
    let count2 = 0;

    for (const animalName of ordem) {
      const animal = this.animais[animalName];
      let can1 = false;
      let can2 = false;

      if (animalName === 'Loco') {
        if (ordem.length > 1) {
          can1 = containsAll(p1, animal.brinquedos);
          can2 = containsAll(p2, animal.brinquedos);
        } else {
          can1 = isSubsequence(p1, animal.brinquedos);
          can2 = isSubsequence(p2, animal.brinquedos);
        }
      } else {
        can1 = isSubsequence(p1, animal.brinquedos);
        can2 = isSubsequence(p2, animal.brinquedos);
      }

      if (count1 >= 3) can1 = false;
      if (count2 >= 3) can2 = false;

      if (can1 && can2) {
        resultados[animalName] = 'abrigo';
      } else if (can1) {
        resultados[animalName] = 'pessoa 1';
        count1++;
      } else if (can2) {
        resultados[animalName] = 'pessoa 2';
        count2++;
      } else {
        resultados[animalName] = 'abrigo';
      }
    }

    const lista = Object.keys(resultados).sort((a,b) => a.localeCompare(b)).map(name => `${name} - ${resultados[name]}`);
    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };

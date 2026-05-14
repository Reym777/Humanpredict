    function generateWellbeingPrediction(sun, moon, mars, saturne) {
        const energy    = answers.q20 || 5;
        const sleep     = answers.q21;
        const sport     = answers.q22;
        const stress    = answers.q23 || 5;
        const diet      = answers.q24;
        const mental    = answers.q25;
        const addiction = answers.q26;
        const st        = getSignTraits(sun);
        let paragraphs  = [];

        const stressText = stress >= 7
            ? t('gen.wellbeing_stress_high')
            : stress <= 3
                ? t('gen.wellbeing_stress_low')
                : t('gen.wellbeing_stress_mid');

        const openerStr = tPick('wellbeing_openers', {
            'saturneSign': `<span class="highlight">${saturne.sign}</span>`,
            'moon': `<span class="highlight">${moon}</span>`,
            'stressText': stressText,
            'marsSign': `<span class="highlight">${mars.sign}</span>`,
            'sun': `<span class="highlight">${sun}</span>`,
            'st.t': st.traits
        });
        paragraphs.push('<p>' + openerStr + '</p>');

        let body = `<p>`;
        if (stress >= 7) {
            body += t('gen.wellbeing_stress') + ' ';
            if (sleep === 'mauvais' || sleep === 'irregulier') {
                body += `Votre sommeil perturb\u00e9 aggrave ce cycle. Priorit\u00e9 absolue\u00a0: r\u00e9tablir une hygi\u00e8ne du sommeil d'ici <span class="date-pred">3 mois</span>. `;
            }
        } else if (energy >= 7) {
            body += t('gen.wellbeing_good') + ' ';
        } else {
            body += `Votre niveau d'\u00e9nergie (${energy}/10) indique une p\u00e9riode de r\u00e9cup\u00e9ration. Respectez ce rythme. `;
        }
        if (sport === 'jamais' || sport === 'rarement') {
            body += `L'absence d'activit\u00e9 physique r\u00e9guli\u00e8re fragilise votre r\u00e9silience \u00e9motionnelle. M\u00eame 20 minutes de marche quotidienne changera votre \u00e9tat mental d'ici <span class="date-pred">6 semaines</span>. `;
        }
        body += `</p>`;
        paragraphs.push(body);

        if (mental === 'anxiete' || mental === 'depression' || mental === 'burn-out') {
            let mentalPara = `<p>`;
            mentalPara += `Votre sant\u00e9 mentale m\u00e9rite une attention prioritaire. La p\u00e9riode actuelle est propice pour initier ou intensifier un suivi th\u00e9rapeutique. D'ici <span class="date-pred">2026</span>, un changement de contexte (travail, lieu de vie, relations) all\u00e8gera consid\u00e9rablement cette pression. `;
            mentalPara += `</p>`;
            paragraphs.push(mentalPara);
        }

        if (addiction && addiction !== 'aucune' && addiction !== 'non') {
            let addPara = `<p>`;
            addPara += `La d\u00e9pendance signal\u00e9e est un symptôme d'un besoin non combl\u00e9 (stimulation, apaisement, appartenance). Identifier ce besoin est la cl\u00e9 pour vous en lib\u00e9rer durablement. `;
            addPara += `</p>`;
            paragraphs.push(addPara);
        }

        let closing = `<p>` + t('gen.wellbeing_2028') + `</p>`;
        paragraphs.push(closing);
        return paragraphs.join('');
    }


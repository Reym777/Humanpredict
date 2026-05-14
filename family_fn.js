    function generateFamilyPrediction(sun, moon, saturne) {
        const childhood  = answers.q1;
        const freq       = answers.q4;
        const hasChildren = answers.q5;
        const mom        = answers.q7;
        const dad        = answers.q8;
        const moved      = answers.q9;
        const emotion    = answers.q10;
        let paragraphs = [];

        const childhoodText = (childhood === 'heureuse' || childhood === 'stable')
            ? t('gen.family_childhood_good')
            : (childhood === 'difficile' || childhood === 'chaotique')
                ? t('gen.family_childhood_hard')
                : t('gen.family_childhood_mixed');

        const openerStr = tPick('family_openers', {
            'moon': `<span class="highlight">${moon}</span>`,
            'saturneSign': `<span class="highlight">${saturne.sign}</span>`,
            'childhoodText': childhoodText,
            'sun': `<span class="highlight">${sun}</span>`
        });
        paragraphs.push('<p>' + openerStr + '</p>');

        let rel = `<p>`;
        if (mom === 'inexistante' || dad === 'inexistante') {
            rel += t('gen.family_saturn', {'saturneSign': saturne.sign}) + ' ';
            if (emotion === 'paix') rel += `Cette paix int\u00e9rieure vous permettra de construire votre propre famille sans projections n\u00e9fastes. `;
            else rel += `Ce vide non r\u00e9solu risque de se manifester dans vos relations. Un travail th\u00e9rapeutique serait b\u00e9n\u00e9fique d'ici <span class="date-pred">1 an</span>. `;
        } else if (mom === 'tendue' || dad === 'tendue') {
            rel += `Les tensions avec vos parents cr\u00e9ent un stress chronique. D'ici <span class="date-pred">12 \u00e0 18 mois</span>, poser des limites claires s'imposera. `;
        } else if (mom === 'proche' || dad === 'proche') {
            rel += `Vos liens familiaux proches sont une force. Cette proximit\u00e9 nourrissante sera un pilier dans les ann\u00e9es \u00e0 venir. `;
        } else {
            rel += `Votre relation familiale est distante mais stable. Cette distance vous prot\u00e8ge autant qu'elle vous isole parfois. `;
        }
        rel += `</p>`;
        paragraphs.push(rel);

        if (hasChildren === 'oui' || hasChildren === 'envisage') {
            let child = `<p>`;
            if (hasChildren === 'oui') {
                child += `En tant que parent, vous reproduisez ou inversez consciemment les mod\u00e8les re\u00e7us. Les <span class="date-pred">3 prochaines ann\u00e9es</span> seront d\u00e9terminantes pour la qualit\u00e9 du lien affectif avec vos enfants. `;
            } else {
                child += `Votre d\u00e9sir de parentalit\u00e9 porte une dimension de gu\u00e9rison. La p\u00e9riode <span class="date-pred">2026\u20132028</span> est propice pour ce projet. `;
            }
            child += `</p>`;
            paragraphs.push(child);
        }

        let closing = `<p>` + t('gen.family_saturn', {'saturneSign': saturne.sign}) + `</p>`;
        paragraphs.push(closing);
        return paragraphs.join('');
    }


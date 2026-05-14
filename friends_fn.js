    function generateFriendsPrediction(sun, moon, mercure) {
        const desc      = answers.q11;
        const conflict  = answers.q12;
        const meet      = answers.q13;
        const network   = answers.q17;
        const online    = answers.q18;
        const st        = getSignTraits(sun);
        let paragraphs  = [];

        const descKeyMap = {leader:'gen.friends_leader', conseiller:'gen.friends_advisor', drole:'gen.friends_funny', fiable:'gen.friends_reliable'};
        const descText = desc ? t(descKeyMap[desc] || 'gen.friends_reliable') : t('gen.friends_reliable');

        const openerStr = tPick('friends_openers', {
            'sun': `<span class="highlight">${sun}</span>`,
            'desc': desc || 'fiable',
            'descText': descText,
            'mercureSign': `<span class="highlight">${mercure.sign}</span>`,
            'st.t': st.traits
        });
        paragraphs.push('<p>' + openerStr + '</p>');

        let body = `<p>`;
        if (conflict === 'evite') {
            body += `Vous \u00e9vitez les conflits au prix de votre authenticit\u00e9. Certaines amiti\u00e9s sont des habitudes plus que des choix. Un \u00e9lagage naturel est pr\u00e9vu d'ici <span class="date-pred">18 mois</span>. `;
        } else if (conflict === 'direct') {
            body += `Votre direct\u00e9 dans les conflits est respect\u00e9e mais parfois mal interpr\u00e9t\u00e9e. Cela \u00e9loigne certaines personnes mais attire celles qui valorisent l'honn\u00eatet\u00e9. `;
        } else {
            body += `Votre gestion des conflits am\u00e9nag\u00e9e vous permet de maintenir des liens durables sans vous sacrifier. `;
        }
        if (network === 'grand') {
            body += `Votre r\u00e9seau \u00e9tendu est une force professionnelle et sociale. Une opportunit\u00e9 viendra d'une relation inattendue dans <span class="date-pred">6 \u00e0 12 mois</span>. `;
        } else if (network === 'petit') {
            body += `Votre cercle restreint est votre force. Ces quelques relations profondes vous soutiennent dans les moments cruciaux. `;
        }
        body += `</p>`;
        paragraphs.push(body);

        let future = `<p>`;
        if (meet === 'serendipite') {
            future += `Les rencontres les plus importantes de votre vie viennent de la s\u00e9rendipit\u00e9. Continuez \u00e0 vous exposer \u00e0 des environnements nouveaux. `;
        } else if (meet === 'affinites') {
            future += `Vous construisez des amiti\u00e9s sur les valeurs communes. Cette s\u00e9lectivit\u00e9 garantit des liens durables mais peut ralentir l'\u00e9largissement de votre cercle. `;
        }
        future += `D'ici <span class="date-pred">2028</span>, une rencontre am\u00e9liorera durablement votre trajectoire personnelle ou professionnelle. `;
        future += `</p>`;
        paragraphs.push(future);
        return paragraphs.join('');
    }


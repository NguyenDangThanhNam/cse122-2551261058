'use strict';

const WONDERS = [
    {
        id: 1,
        name: 'Vịnh Hạ Long',
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
        image: 'images/1-vinh-ha-long.jpg',
        alt: 'Vịnh Hạ Long với các đảo đá vôi'
    },
    {
        id: 2,
        name: 'Hang Sơn Đoòng',
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
        image: 'images/2-son-doong.jpg',
        alt: 'Bên trong hang Sơn Đoòng'
    },
    {
        id: 3,
        name: 'Thác Bản Giốc',
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
        image: 'images/3-thac-ban-gioc.jpg',
        alt: 'Toàn cảnh thác Bản Giốc ở Cao Bằng'
    },
    {
        id: 4,
        name: 'Fansipan',
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
        image: 'images/4-fansipan.jpg',
        alt: 'Đỉnh núi Fansipan trong biển mây'
    },
    {
        id: 5,
        name: 'Đồng bằng sông Cửu Long',
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
        image: 'images/5-mekong.jpg',
        alt: 'Cảnh chợ nổi miền sông nước Đồng bằng sông Cửu Long'
    },
    {
        id: 6,
        name: 'Động Phong Nha',
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
        image: 'images/6-phong-nha.jpg',
        alt: 'Thạch nhũ bên trong động Phong Nha'
    }
];

function createWonderCard(wonder) {
    const article = document.createElement('article');
    article.className = 'the';

    const img = document.createElement('img');
    img.className = 'card-image';
    img.setAttribute('src', wonder.image);
    img.setAttribute('alt', wonder.alt);
    img.setAttribute('width', '400');
    img.setAttribute('height', '150');

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('h2');
    title.className = 'card-title';
    title.textContent = `${wonder.id}. ${wonder.name}`;

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = wonder.description;

    body.appendChild(title);
    body.appendChild(desc);
    article.appendChild(img);
    article.appendChild(body);

    return article;
}

function renderWonders() {
    const grid = document.getElementById('wonders-grid');
    if (!grid) {
        return;
    }

    const fragment = document.createDocumentFragment();
    WONDERS.forEach((wonder) => {
        fragment.appendChild(createWonderCard(wonder));
    });

    grid.textContent = '';
    grid.appendChild(fragment);
}

renderWonders();
export function formatedClasses(styleModules, strClasses) {
    let classList = [];
    let classes = strClasses.split(' ').map(className => className.trim()).filter(className => !!className && className.length > 0);

    classes.forEach(className => {

        let targetStyleModule = findBestStyleModule(styleModules, className);
        classList.push(!!targetStyleModule ? targetStyleModule[className] : className);

    });

    return classList.join(" ").replaceAll('null' , '').trim();
}


function findBestStyleModule(styleModules, className) {
    if (typeof styleModules !== Array)
        return styleModules[className] ? styleModules : null;

    return styleModules.find(styleModule => !!styleModule[className]);
}